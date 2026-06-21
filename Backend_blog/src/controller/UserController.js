import { wrapAsync } from "../Utils/wrapAsync.js";
import { ApiError } from "../Utils/errorHandler.js";
import { ApiResponse } from "../Utils/responseHandler.js";
import { generateAccessToken } from "../Utils/generateAcessToken.js";
import { generateRefreshToken } from "../Utils/generateRefreshToken.js";
import { User } from "../model/UserModel.js";
import jwt from "jsonwebtoken";

const generateAccessAndRefreshTokens = async (adminId, next) => {
    const user = await User.findById(adminId);

    if (!user) {
        return next(new ApiError(404, "user not found"));
    }
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;

    await user.save({ validateBeforeSave: false });

    if (!accessToken || !refreshToken) {
        return next(new ApiError(500, "Failed to generate tokens"));
    }

    return { accessToken, refreshToken };
};

export const createUser = wrapAsync(async (req, res, next) => {
    const { name, email, password, role } = req.body;

    console.log(email, name, password);

    const user = await User.create({
        name,
        email,
        password,
        role,
    });

    console.log(User);

    if (!user) {
        return next(new ApiError(400, "User not created"));
    }

    res.status(201).json(new ApiResponse(201, user));
});


export const loginUser = wrapAsync(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new ApiError(400, "Email , password  are required"));
    }

    const user = await User.findOne({ email });

    if (!user) {
        return next(new ApiError(404, "user does not exist"));
    }

    const isPasswordValid = await user.isValidPassword(password);


    if (!isPasswordValid) {
        return next(new ApiError(401, "Invalid user credentials"));
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
        user._id, next
    );

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    //   const { password: _, ...user } = user.toObject();

    return res
        .status(200)
        .cookie("accessToken", accessToken)
        .cookie("refreshToken", refreshToken)
        .json(
            new ApiResponse(
                200,
                {
                    user: user,
                    accessToken,
                    refreshToken,
                },
                "Admin logged in successfully"
            )
        );
});

export const refreshAccessTokenAdmin = wrapAsync(async (req, res, next) => {
    const incomingRefreshToken =
        req.cookies.refreshToken || req.body.refreshToken;

    if (!incomingRefreshToken) {
        return next(new ApiError(401, "Unauthorized request"));
    }

    let decodedToken;
    try {
        decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        );
    } catch (error) {
        return next(new ApiError(401, "Invalid refresh token"));
    }

    const user = await User.findById(decodedToken?.id);
    if (!user) {
        return next(new ApiError(401, "Invalid refresh token"));
    }

    if (incomingRefreshToken !== user?.refreshToken) {
        return next(new ApiError(401, "Refresh token is expired or used"));
    }

    const { accessToken, refreshToken: newRefreshToken } =
        await generateAccessAndRefreshTokens(user._id, next);

    return res
        .status(200)
        .cookie("accessToken", accessToken)
        .cookie("refreshToken", newRefreshToken)
        .json(
            new ApiResponse(
                200,
                { accessToken, refreshToken: newRefreshToken },
                "Access token refreshed"
            )
        );
});

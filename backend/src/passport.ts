import { Strategy as GoogleStrategy, Profile } from "passport-google-oauth20";
import jwt from "jsonwebtoken";
import passport from "passport";
import prisma from "./db";
import { Request } from "express";
import { v4 as uuidv4 } from "uuid";
import { Rating, ratingSchema } from "./auth/zodValidation";

function getGoogleOAuthConfig() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL, JWT_SECRET } =
    process.env;
  if (
    !GOOGLE_CLIENT_ID ||
    !GOOGLE_CLIENT_SECRET ||
    !GOOGLE_CALLBACK_URL ||
    !JWT_SECRET
  ) {
    return undefined;
  }
  return {
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: GOOGLE_CALLBACK_URL,
  };
}

export function isGoogleOAuthConfigured() {
  return getGoogleOAuthConfig() !== undefined;
}

export function initPassport() {
  const googleOAuthConfig = getGoogleOAuthConfig();
  if (!googleOAuthConfig) {
    console.warn(
      "Google OAuth is disabled: configure GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL, and JWT_SECRET to enable it."
    );
    return;
  }

  passport.use(
    new GoogleStrategy(
      {
        clientID: googleOAuthConfig.clientID,
        clientSecret: googleOAuthConfig.clientSecret,
        callbackURL: googleOAuthConfig.callbackURL,
        passReqToCallback: true,
      },
      async function (
        req: Request,
        accessToken: string,
        refreshToken: string,
        profile: Profile,
        done: (error: any, user?: any) => void
      ) {
        const email = profile.emails?.[0]?.value;

        if (!email) return done(new Error("Email not found in Google profile"));

        const defaultRating: Rating = ratingSchema.parse({
          blitz: 500,
          rapid: 500,
          daily: 500,
        });

        try {
          const user = await prisma.user.upsert({
            create: {
              email,
              username: (profile.displayName + uuidv4())
                .replace(/\s+/g, "")
                .slice(0, 9),
              name: profile.displayName,
              rating:defaultRating,
              profile: profile._json.picture,
              provider: "GOOGLE",
            },
            update: {
              name: profile.displayName,
            },
            where: { email },
          });

          return done(null, user); // ✅ Just pass the user
        } catch (error) {
          return done(error);
        }
      }
    )
  );
}

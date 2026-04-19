# Yonsei Venture Backend Guide

## Overview

This backend is built with Node.js, Express, MongoDB Atlas, and Mongoose.

Main features:

- JWT-based authentication
- Role-based access control for `general`, `wave`, and `super`
- CRUD APIs for users, teams, programs, registrations, notices, QA, requests, news, comments, and etc data
- Cloudflare R2-based file and image upload storage
- Seed scripts for sample data and center information

Base API prefix:

- `/api`

## Environment Variables

Required environment variables:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME`
- `R2_PUBLIC_BASE_URL`

Cloudflare R2 is used for uploaded assets.

Stored object key examples:

- `images/program/...`
- `files/program/...`
- `files/request/...`
- `images/news/...`
- `images/place/...`

## Authentication

Authentication routes:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Login request expects:

```json
{
  "email": "admin@yonseiventure.test",
  "pwd": "test1234",
  "type": "super"
}
```

Roles:

- `general`
- `wave`
- `super`

Protected routes use:

- `Authorization: Bearer <token>`

## Domain Routes

### User

- `POST /api/user`
- `GET /api/user`
- `GET /api/user/:id`
- `PUT /api/user/:id`
- `DELETE /api/user/:id`

Notes:

- `GET /api/user` and `POST /api/user` require `super`
- Passwords are stored hashed
- `pwd` is never returned

### Team

- `POST /api/team`
- `GET /api/team`
- `GET /api/team/user/:userId`
- `GET /api/team/:id`
- `PUT /api/team/:id`
- `DELETE /api/team/:id`

### Program

- `POST /api/program`
- `GET /api/program`
- `GET /api/program/:id`
- `PUT /api/program/:id`
- `DELETE /api/program/:id`

Upload fields:

- `poster`: image file, single
- `files`: attachment files, multiple

Program fields:

- `title`
- `content`
- `startDate`
- `endDate`
- `capacity`
- `poster`
- `files`
- `hashTags`

Program GET responses include:

- `pendingRegistrationCount`
- when a valid `super` token is sent, responses also include `registrations`
- each registration entry includes the populated `userId` summary with `userId`, `name`, `phone`, and `studentId`

User fields include:

- `studentId` for student accounts
- empty string when no student number exists

### Registration

- `POST /api/registration`
- `GET /api/registration`
- `GET /api/registration/:id`
- `PUT /api/registration/:id`
- `DELETE /api/registration/:id`

Registration rules:

- `programId`, `userId`, `status`
- create defaults to `pending`
- creation checks `Program.capacity`
- pending registrations cannot exceed capacity

### Notice

- `POST /api/notice`
- `GET /api/notice`
- `GET /api/notice/:id`
- `PUT /api/notice/:id`
- `DELETE /api/notice/:id`

Upload fields:

- `files`

### QA

- `POST /api/qa`
- `GET /api/qa/wave`
- `GET /api/qa/community`
- `GET /api/qa/:id`
- `PUT /api/qa/:id`
- `DELETE /api/qa/:id`

QA rules:

- `GET /api/qa/wave` returns only `isWave=true` items
- `GET /api/qa/community` returns only `isWave=false` items
- list responses contain only `title` and `state`
- `GET /api/qa/:id` uses QA id
- if `isOpen=false`, password must be provided through `?pw=` or `?password=`
- detail response excludes `pwd`
- detail response also excludes `userId`

### Request

- `POST /api/request`
- `GET /api/request`
- `GET /api/request/:id`
- `PUT /api/request/:id`
- `PUT /api/request/:id/status`
- `DELETE /api/request/:id`

Upload fields:

- `files`

Request rules:

- detail can require `?pw=...`
- `pwd` is never returned in GET responses
- `state` updates are handled separately through `/status`
- request states use `pending`, `approved`, and `rejected`

### News

- `POST /api/news`
- `GET /api/news`
- `GET /api/news/:id`
- `PUT /api/news/:id`
- `DELETE /api/news/:id`

Upload fields:

- `imgs`

### Place

- `POST /api/place`
- `GET /api/place`
- `GET /api/place/:id`
- `PUT /api/place/:id`
- `DELETE /api/place/:id`

Upload fields:

- `imgs`

### Comment

- `POST /api/comment`
- `GET /api/comment`
- `GET /api/comment/:id`
- `PUT /api/comment/:id`
- `DELETE /api/comment/:id`

Comment rules:

- exactly one of `requestId` or `qaId` should be used

### Etc

- `POST /api/etc`
- `GET /api/etc`
- `GET /api/etc/:id`
- `PUT /api/etc/:id`
- `DELETE /api/etc/:id`
- `GET /api/etc/name?where=<key>`
- `PUT /api/etc/name?where=<key>`

Etc uses:

- `where` as the logical key
- `data` as flexible JSON

Current center data keys:

- `greetings`
- `missionVision`
- `history`
- `organization`
- `addressInfo`
- `phone`
- `vision`

## Upload Behavior

Uploads are sent to Cloudflare R2 through the S3-compatible API.

Successful uploads store public URLs in MongoDB.

Verified upload case:

- program poster image upload
- program PDF upload
- program HWP upload

Verified sample R2 URL pattern:

- `https://<public-base-url>/images/program/...`
- `https://<public-base-url>/files/program/...`

## Seed Scripts

Available scripts:

- `node scripts/seedSampleData.js`
- `node scripts/seedCenterEtcData.js`

Seed accounts:

- `admin@yonseiventure.test / test1234 / super`
- `wave@yonseiventure.test / test1234 / wave`
- `general@yonseiventure.test / test1234 / general`

## Current Sample Data Counts

Verified latest counts:

- `User`: 27
- `Team`: 10
- `Program`: 6
- `Registration`: 9
- `Notice`: 3
- `QA`: 4
- `Request`: 3
- `News`: 3
- `Place`: 3
- `Comment`: 8
- `Etc`: 9

## Verification Summary

The following flows were verified successfully:

- sample data seed script
- center etc seed script
- auth login for `super` and `general`
- auth me
- auth logout
- program list and detail
- program response contains `pendingRegistrationCount`
- program create, update, and delete
- program upload for poster, PDF, and HWP
- registration creation with auth
- registration list
- registration delete
- notice list
- notice detail
- news list
- news detail
- place list
- place detail
- comment list
- comment create and delete
- etc lookup with `where`
- etc update by `where`
- QA wave/community list split
- QA private detail with wrong password returns `403`
- QA private detail with correct password returns `200`
- QA detail excludes `userId` and `pwd`
- QA create, update, and delete
- request detail with wrong password returns `403`
- request detail with correct password returns `200`
- request GET responses exclude `pwd`
- request status-only update route
- Cloudflare R2 upload for program poster, PDF, and HWP
- team lookup by user id

## Notes

- Some create and update routes are protected and require JWT.
- `logout` is stateless and returns success for client-side token cleanup.
- Existing data from prior work may remain in MongoDB; current counts reflect the latest seeded and tested state.

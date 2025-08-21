# Builder image
FROM devdocker-repo.frontiir.net/node:18-alpine as build

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install -g npm@latest @swc/core-linux-musl

RUN npm ci

COPY . .

RUN npm run build

# Runtime image
FROM docker-repo.frontiir.net/sa-dev/nginx:alpine

COPY --from=build /usr/src/app/dist/ /usr/share/nginx/html

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx/nginx.conf /etc/nginx/conf.d
FROM node:24

WORKDIR /fork-ts-checker-notifier-webpack-plugin

# install packages
COPY package.json package-lock.json ./
RUN npm ci

# build
COPY index.ts tsconfig.json ./
COPY images ./images/
RUN npm run build

# tests
COPY index.test.ts ./
CMD ["npm", "test"]

# build and run tests with:
# docker build -t fork-ts-checker-notifier-webpack-plugin .
# docker run -it fork-ts-checker-notifier-webpack-plugin

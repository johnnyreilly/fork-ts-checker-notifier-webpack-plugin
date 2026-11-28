FROM node:24

WORKDIR /fork-ts-checker-notifier-webpack-plugin

# install packages
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# build
COPY index.ts tsconfig.json ./
COPY images ./images/
RUN yarn build

# tests
COPY index.test.ts ./
CMD ["yarn", "test"]

# build and run tests with:
# docker build -t fork-ts-checker-notifier-webpack-plugin .
# docker run -it fork-ts-checker-notifier-webpack-plugin

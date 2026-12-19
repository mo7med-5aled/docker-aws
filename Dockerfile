FROM node:20 AS base

FROM base AS development

WORKDIR /app
COPY package.json .
RUN npm install
COPY . .    

EXPOSE 6000
CMD ["npm", "run", "dev"]

FROM base AS production

WORKDIR /app
COPY package.json .
RUN npm install --only=production
COPY . .

EXPOSE 6000
CMD ["npm", "start"]

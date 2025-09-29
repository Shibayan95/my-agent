import winston from "winston";

export interface AppDependencies {
    getFromConfig: (key: string) => any;
    logger: winston.Logger;
}
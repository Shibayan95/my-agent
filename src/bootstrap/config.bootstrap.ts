import * as dotenv from "dotenv";
import * as appConfig from "../config/app.config";
dotenv.config();

export const getFromConfig = (key: string) => {
    return appConfig[key];
  }

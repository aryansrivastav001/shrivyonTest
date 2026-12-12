import type { Connection } from "mongoose";

declare global{
  var mongoose:{
    conn:Connection | null,
    promise :Promise <Connection> | null
  }
}

declare module "nodemailer" {
  export function createTransport(options: any, defaults?: any): any;
  export interface Transporter {
    sendMail(mailOptions: any, callback?: (err: Error, info: any) => void): Promise<any>;
  }
}

export {};

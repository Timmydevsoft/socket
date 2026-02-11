import CallService from "./call.service";
import { Request, Response } from "express";

export default class CallCotroller{
    static async getToken(req: Request, res: Response){
        try{
            
            const{token, roomid} = CallService.getToken(req.body.participanit_id as string)

        return res.status(200).json({roomid, token})
        }
        catch(err: any){
        return res.status(500).json({message: err?.message})
        }

    }

    static async getRoomId(req: Request, res: Response){
        try{
            const result = await CallService.getRoomId(req.body.token)
            return res.status(200).json(result)
        }
        catch(err){
            console.log(err)
            return res.status(500).json(err)
        }
    }
}
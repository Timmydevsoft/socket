import jwt from "jsonwebtoken"
import axios from "axios"

export default class CallService {
    static getToken(participant_id: string) {
        // 1. Clean the keys to remove any accidental whitespace from .env
        const api_key = process.env.VIDEOSDK_KEY?.trim() as string;
        const api_secret = process.env.VIDEOSDK_SECRET?.trim() as string;
    
        const payload = {
            apikey: api_key,
            permissions: ["allow_join"],
            // version: 2,
            // participantId: participant_id, 
            roles: ['rtc'],
        };
    
        // 2. Explicitly define the algorithm as HS256
        const token = jwt.sign(payload, api_secret, { 
            expiresIn: '120m', 
            algorithm: 'HS256' // VideoSDK specifically looks for this
        });
    
        return { token, roomid: "2dcdq2g" };
    }

    static async getRoomId(token: string){
        
        const res = await axios.post('https://api.videosdk.live/v2/rooms', {},
            {
                headers:{
                    'Authorization': this.getToken("").token
                }
            }
        )

        const resdata = res.data

        return resdata
    }
    
}
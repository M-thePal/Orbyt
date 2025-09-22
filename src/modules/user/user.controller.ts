import { Request, Response } from 'express';
import { LivekitService } from './livekit.service.js';

const livekitService = new LivekitService();


export const userRoutes = (app: any) => {
  app.get('/api/users', async (req: Request, res: Response) => {

    try {
      const roomName = `room-${Date.now()}`;
      const participantName =  req.query.participant as string;
      const programmingLanguage=req.query.language as string

      // 1. Create room
      await livekitService.createRoom(roomName,programmingLanguage);
       // runCommand(roomName)

      // 2. Dispatch AI Agent
      await livekitService.dispatchAgent(roomName, 'inv');
      // 3. Generate token for user
      const token = await livekitService.createToken(roomName, participantName);

      // 4. Generate join URL
      const url = livekitService.generateRoomUrl(roomName, token);

      res.status(201).json({
        room: roomName,
        url,
        message: "AI agent is waiting for you in the room!",
      });
    } catch (error: any) {
      console.error('Room creation failed:', error);
      res.status(500).json({
        error: 'Failed to create room or dispatch agent',
        details: error.message,
      });
    }
  });

};
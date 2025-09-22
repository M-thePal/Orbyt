import {
  AccessToken,
  CreateOptions,
  RoomServiceClient,
} from 'livekit-server-sdk';
import { AgentDispatchClient } from 'livekit-server-sdk';
import dotenv from 'dotenv';

dotenv.config();

const LIVEKIT_HOST =
  process.env.LIVEKIT_URL || 'wss://your-subdomain.livekit.cloud';

export class LivekitService {
  private roomService: RoomServiceClient;
  private agentDispatchClient: AgentDispatchClient;
  constructor() {
    this.roomService = new RoomServiceClient(
      LIVEKIT_HOST.replace('wss://', 'https://'),
      process.env.LIVEKIT_API_KEY!,
      process.env.LIVEKIT_API_SECRET!,
    );

    this.agentDispatchClient = new AgentDispatchClient(
      LIVEKIT_HOST,
      process.env.LIVEKIT_API_KEY!,
      process.env.LIVEKIT_API_SECRET!,
    );
  }

  async createRoom(roomName: string,programmingLanguage:string): Promise<void> {
    const opts: CreateOptions = {
      name: roomName,
      emptyTimeout: 10 * 60,
      maxParticipants: 4,
      metadata:programmingLanguage
    };

    try {
      await this.roomService.createRoom(opts);
      console.log(`✅ Room "${roomName}" created`);
    } catch (error: any) {
      if (error.status === 409) {
        console.log(`ℹ️ Room "${roomName}" already exists`);
        return;
      }
      throw error;
    }
  }

  async createToken(
    roomName: string,
    participantName: string,
  ): Promise<string> {
    const at = new AccessToken(
      process.env.LIVEKIT_API_KEY!,
      process.env.LIVEKIT_API_SECRET!,
      {
        identity: participantName,
        ttl: '10m',
      },
    );

    at.addGrant({
      roomJoin: true,
      room: roomName,
      roomList: true,
      roomAdmin: true, // needed for agent dispatch?
    });

    return await at.toJwt();
  }

  async dispatchAgent(roomName: string, agentName: string): Promise<void> {
    try {
      const dispatch = await this.agentDispatchClient.createDispatch(
        roomName,
        agentName,
        // { metadata: JSON.stringify({ instructions }) }, // ✅ correct field
      );
      console.log(`🤖 Agent "${agentName}" dispatched to room "${roomName}" with instructions`);
    } catch (error) {
      console.error('❌ Failed to dispatch agent:', error);
      throw error;
    }
  }

  generateRoomUrl(roomName: string, token: string): string {
    return `https://meet.livekit.io/custom?liveKitUrl=${encodeURIComponent(LIVEKIT_HOST)}&token=${encodeURIComponent(token)}`;
  }

}

import { getNeo4jSession } from '../config/db';
import { IUser } from '../models/User';
import { ITransport } from '../models/Transport';

export class SyncService {

    // Sync User (Client/Driver) to Neo4j
    static async syncUser(user: IUser) {
        const session = getNeo4jSession();
        try {
            if (user.role === 'client') {
                await session.run(
                    `MERGE (u:User {email: $email}) 
                     MERGE (c:Client {client_id: $id}) 
                     MERGE (u)-[:IS_CLIENT]->(c)
                     SET u.nom = $nom, c.nom = $nom, c.email = $email`,
                    { email: user.email, id: user._id.toString(), nom: user.nom }
                );
            } else if (user.role === 'chauffeur') {
                await session.run(
                    `MERGE (u:User {email: $email}) 
                     MERGE (d:Driver {chauffeur_id: $id}) 
                     MERGE (u)-[:IS_DRIVER]->(d)
                     SET u.nom = $nom, d.nom = $nom`,
                    { email: user.email, id: user._id.toString(), nom: user.nom }
                );
            } else {
                await session.run(
                    `MERGE (u:User {email: $email}) 
                     SET u.nom = $nom, u.role = 'admin'`,
                    { email: user.email, nom: user.nom }
                );
            }
            console.log(`Synced User ${user.email} to Neo4j`);
        } catch (error) {
            console.error('Neo4j Sync Error (User):', error);
            // In production, push to a retry queue (Redis/RabbitMQ)
        } finally {
            await session.close();
        }
    }

    // Sync Transport Creation
    static async syncTransport(transport: ITransport) {
        const session = getNeo4jSession();
        try {
            // Create Transport Node and link to Client
            await session.run(
                `MATCH (c:Client {client_id: $clientId})
                 MERGE (t:Transport {code_suivi: $code})
                 MERGE (c)-[:REQUESTED]->(t)
                 SET t.status = $status, t.transport_id = $id`,
                {
                    clientId: transport.client_id.toString(),
                    code: transport.code_suivi,
                    status: transport.statut,
                    id: transport._id.toString()
                }
            );
            console.log(`Synced Transport ${transport.code_suivi} to Neo4j`);
        } catch (error) {
            console.error('Neo4j Sync Error (Transport):', error);
        } finally {
            await session.close();
        }
    }

    // Sync Driver Assignment
    static async syncAssignment(transport: ITransport) {
        if (!transport.chauffeur_id || !transport.vehicule_id) return;

        const session = getNeo4jSession();
        try {
            await session.run(
                `MATCH (t:Transport {code_suivi: $code})
                 MATCH (d:Driver {chauffeur_id: $driverId})
                 MERGE (t)-[:ASSIGNED_TO]->(d)
                 SET t.status = 'assigne'`,
                {
                    code: transport.code_suivi,
                    driverId: transport.chauffeur_id.toString()
                }
            );
            // Verify Vehicle relationship if needed (Graph complexity choice)
            // MERGE (v:Vehicle {immatriculation: ...}) <- requires fetching vehicle details usually
            // For now, let's keep it simple or assume we passed Vehicle data.
            console.log(`Synced Assignment ${transport.code_suivi} to Neo4j`);
        } catch (error) {
            console.error('Neo4j Sync Error (Assignment):', error);
        } finally {
            await session.close();
        }
    }
}

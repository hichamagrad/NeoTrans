import fs from 'fs';
import path from 'path';
import { neo4jDriver } from '../../src/config/db';

const runCypher = async () => {
    const session = neo4jDriver.session();
    try {
        const cypherPath = path.join(__dirname, 'setup.cypher');

        // Read and Clean
        const cypherContent = fs.readFileSync(cypherPath, 'utf-8');

        // Remove comments // ...
        const cleanContent = cypherContent.replace(/\/\/.*$/gm, '');

        // Split by semicolon
        const commands = cleanContent
            .split(';')
            .map(cmd => cmd.trim())
            .filter(cmd => cmd.length > 0);

        console.log(`Found ${commands.length} Neo4j commands to execute.`);

        for (const cmd of commands) {
            console.log(`Executing: ${cmd.substring(0, 50)}...`);
            await session.run(cmd);
        }

        console.log('Neo4j Setup Complete.');
    } catch (error) {
        console.error('Neo4j Setup Error:', error);
    } finally {
        await session.close();
        await neo4jDriver.close();
        process.exit(0);
    }
};

runCypher();

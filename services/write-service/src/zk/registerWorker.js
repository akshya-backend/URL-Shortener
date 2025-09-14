import zookeeper from "node-zookeeper-client";
import { getZkClient } from "./zkClient.js";

const ASSIGNED_PATH = "/assigned"; // persistent claims
const LIVE_PATH = "/live";         // ephemeral liveness

/**
 * Ensure base paths exist
 */
function ensurePath(client, path) {
  return new Promise((resolve, reject) => {
    client.mkdirp(path, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

/**
 * Try to register a worker with hybrid (persistent + ephemeral) znodes
 */
export async function registerWorker() {
  const client = getZkClient();

  await ensurePath(client, ASSIGNED_PATH);
  await ensurePath(client, LIVE_PATH);

  return new Promise((resolve, reject) => {
    let workerId = null;

    function tryAssign(id) {
      const claimPath = `${ASSIGNED_PATH}/worker-${id}`;
      const livePath = `${LIVE_PATH}/worker-${id}`;

      // Check if persistent claim exists
      client.exists(claimPath, (err, stat) => {
        if (err) return reject(err);

        if (!stat) {
          // No persistent claim → create it
          client.create(claimPath, Buffer.from("claimed"), zookeeper.CreateMode.PERSISTENT, (err2) => {
            if (err2) return reject(err2);

            // Now create ephemeral liveness node
            client.create(livePath, Buffer.from("alive"), zookeeper.CreateMode.EPHEMERAL, (err3) => {
              if (err3) return reject(err3);

              console.log(`[ZooKeeper] Worker ${id} registered`);
              resolve(id);
            });
          });
        } else {
          // Already claimed → check next ID
          nextId();
        }
      });
    }

    let currentId = 0;
    function nextId() {
      if (currentId > 1023) {
        return reject(new Error("No free workerId available!"));
      }
      tryAssign(currentId++);
    }

    nextId();
  });
}

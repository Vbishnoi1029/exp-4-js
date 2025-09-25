class Database {
  constructor() {
    this.A = 100;
    this.locked = false;
  }

  lock() {
    if (this.locked) {
      return false; // already locked
    }
    this.locked = true;
    return true;
  }

  unlock() {
    this.locked = false;
  }
}

const db = new Database();

async function transaction1() {
  while (!db.lock()) {
    await new Promise(r => setTimeout(r, 10)); // wait
  }
  console.log('T1 locked');
  let temp = db.A;
  temp = temp + 50;
  await new Promise(r => setTimeout(r, 100)); // simulate delay
  db.A = temp;
  console.log('T1 updated A to', db.A);
  db.unlock();
  console.log('T1 unlocked');
}

async function transaction2() {
  while (!db.lock()) {
    await new Promise(r => setTimeout(r, 10));
  }
  console.log('T2 locked');
  let temp = db.A;
  temp = temp * 2;
  await new Promise(r => setTimeout(r, 50)); // simulate delay
  db.A = temp;
  console.log('T2 updated A to', db.A);
  db.unlock();
  console.log('T2 unlocked');
}

async function run() {
  await Promise.all([transaction1(), transaction2()]);
  console.log('Final value of A:', db.A);
}

run();

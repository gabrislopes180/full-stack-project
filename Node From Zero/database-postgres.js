import db from "./db.js";

export class DatabasePostgres {
  #users = new Map();

  async list(search) {
    let users;

    if (search) {
      users = await db`select * from users where name iLike ${`%${search}%`}`;
    } else {
      users = await db`select * from users`;
    }
    return users;
  }

  async create(user) {
    const { name, email, phone } = user;

    await db`
    insert into users (name, email, phone)
    values (${name}, ${email}, ${phone})
  `;
  }

  async update(id, user) {
    const { name, email, phone } = user;
    await db`update users set name = ${name}, email = ${email}, phone = ${phone} where id = ${id}`;
  }

  async delete(id) {
    await db`delete from users where id = ${id}`;
  }
}

/** Reads one row from each table. Supabase pauses a free project that gets less than a few database requests a day. */
export default class KeepAliveRepository {
  static #TABLES = ['keep_alive', 'projects', 'skills'];

  #database;

  constructor(database) {
    this.#database = database;
  }

  async ping() {
    const results = await Promise.all(
      KeepAliveRepository.#TABLES.map(table => this.#database.from(table).select('id').limit(1))
    );
    const failed = results.find(({ error }) => error);
    if (failed) throw new Error(failed.error.message);
  }
}

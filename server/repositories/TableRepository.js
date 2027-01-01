/** Base class for reading one table. Subclasses choose the order of the rows and the shape of the result. */
export default class TableRepository {
  #database;
  #table;

  constructor(database, table) {
    this.#database = database;
    this.#table = table;
  }

  async getAll() {
    const { data, error } = await this.sort(this.#database.from(this.#table).select('*'));
    if (error) throw new Error(error.message);
    return this.toResult(data);
  }

  sort(query) {
    return query.order('id', { ascending: true });
  }

  toResult(rows) {
    return rows;
  }
}

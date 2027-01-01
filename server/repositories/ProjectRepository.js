/** Reads the projects. Rows without a sort_order go last, and the site still works before that column exists. */
import TableRepository from './TableRepository.js';

export default class ProjectRepository extends TableRepository {
  constructor(database) {
    super(database, 'projects');
  }

  toResult(rows) {
    const position = ({ sort_order }) => sort_order ?? Number.MAX_SAFE_INTEGER;

    return [...rows]
      .sort((a, b) => position(a) - position(b))
      .map(row => ({
        imgSrc: row.img_src,
        title: row.title,
        projectLink: row.project_link,
        summary: row.summary,
        builtWith: row.built_with,
        cardColor: row.card_color,
        kind: row.kind
      }));
  }
}

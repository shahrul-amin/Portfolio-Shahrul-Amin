/** Reads the skills and groups them by category. */
import TableRepository from './TableRepository.js';

export default class SkillRepository extends TableRepository {
  constructor(database) {
    super(database, 'skills');
  }

  sort(query) {
    return super.sort(query.order('category_order', { ascending: true }));
  }

  toResult(rows) {
    const groups = {};
    rows.forEach(({ category, label, description }) => {
      groups[category] ??= [];
      groups[category].push({ label, desc: description });
    });
    return groups;
  }
}

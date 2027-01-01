/* Fills in the redesigned site's projects and skills. Run it once in the Supabase SQL editor, after the new site is live.
   It all runs or none of it does, and a second run stops at the backup tables and changes nothing.
   The old rows are kept in two backup tables that the public API cannot read. Only projects with a summary get a card, and Robo Edu is removed.
   The last query should show 4 projects and 36 skills. */
begin;

create table public.projects_backup_20270102 as select * from public.projects;
create table public.skills_backup_20270102 as select * from public.skills;
alter table public.projects_backup_20270102 enable row level security;
alter table public.skills_backup_20270102 enable row level security;

alter table public.projects
  add column if not exists summary text,
  add column if not exists built_with text,
  add column if not exists card_color text,
  add column if not exists kind text,
  add column if not exists sort_order integer;

update public.projects as p
set sort_order = v.sort_order, title = v.title, kind = v.kind, card_color = v.card_color,
    img_src = v.img_src, summary = v.summary, built_with = v.built_with
from (values
  ('https://github.com/shahrul-amin/Auto_Loan', 1, 'AutoLoan', 'Mobile app', 'blue', '/images/project/autoloan.webp',
   'A mobile app that scores credit and predicts loan approval. When it says no, it explains what would need to change for a yes.',
   'Flutter, Flask, Firebase, scikit-learn, DiCE'),
  ('https://github.com/shahrul-amin/Datagent', 2, 'Datagent', 'AI agent', 'pale', '/images/project/datagent.webp',
   'Upload a dataset and ask about it in plain English. An AI agent explores it, answers and draws the charts.',
   'React, Flask, Gemini API, Plotly'),
  ('https://github.com/shahrul-amin/Vehicle-Counting-Using-YOLOv3-and-SORT', 3, 'Vehicle counting', 'Object tracking', 'yellow', '/images/project/vehicle-counting.webp',
   'Counts cars crossing a line in traffic video, follows each one from frame to frame and estimates its speed.',
   'YOLOv3, SORT, Python'),
  ('https://github.com/shahrul-amin/Incremental-Object-Detection', 4, 'Incremental learning', 'Object detection', 'black', '/images/project/incremental-learning.webp',
   'Teaches an object detector new classes without losing the old ones. This is the code behind my IEEE Access paper.',
   'PyTorch, Detectron2, Python')
) as v(project_link, sort_order, title, kind, card_color, img_src, summary, built_with)
where p.project_link = v.project_link;

delete from public.projects
where project_link = 'https://github.com/shahrul-amin/robo-edu';

delete from public.skills;

insert into public.skills (category, category_order, img_src, label, description) values
  ('AI and machine learning', 1, '', 'PyTorch', 'Deep learning framework'),
  ('AI and machine learning', 1, '', 'TensorFlow', 'Machine learning framework'),
  ('AI and machine learning', 1, '', 'Hugging Face', 'Model hub and libraries'),
  ('AI and machine learning', 1, '', 'LangChain', 'LLM framework'),
  ('AI and machine learning', 1, '', 'RAG', 'Retrieval-augmented generation'),
  ('AI and machine learning', 1, '', 'LoRA / QLoRA', 'Fine-tuning methods'),
  ('AI and machine learning', 1, '', 'Unsloth', 'LLM fine-tuning library'),
  ('AI and machine learning', 1, '', 'llama.cpp', 'Local LLM inference'),
  ('AI and machine learning', 1, '', 'Ollama', 'Local LLM runner'),
  ('AI and machine learning', 1, '', 'NLP', 'Natural language processing'),
  ('Computer vision', 2, '', 'OpenCV', 'Computer vision library'),
  ('Computer vision', 2, '', 'YOLO', 'Object detection models'),
  ('Computer vision', 2, '', 'Detectron2', 'Object detection library'),
  ('Computer vision', 2, '', 'OCR', 'Optical character recognition'),
  ('Computer vision', 2, '', 'ONNX', 'Model exchange format'),
  ('Computer vision', 2, '', 'TensorRT', 'GPU inference'),
  ('Cloud and DevOps', 3, '', 'Docker', 'Containers'),
  ('Cloud and DevOps', 3, '', 'Kubernetes', 'Container orchestration'),
  ('Cloud and DevOps', 3, '', 'AWS', 'Cloud platform'),
  ('Cloud and DevOps', 3, '', 'GCP', 'Cloud platform'),
  ('Cloud and DevOps', 3, '', 'Azure', 'Cloud platform'),
  ('Cloud and DevOps', 3, '', 'CI/CD', 'Build and release automation'),
  ('Cloud and DevOps', 3, '', 'GitHub Actions', 'CI/CD workflows'),
  ('Cloud and DevOps', 3, '', 'Git', 'Version control'),
  ('Programming', 4, '', 'Python', 'Programming language'),
  ('Programming', 4, '', 'JavaScript', 'Programming language'),
  ('Programming', 4, '', 'TypeScript', 'Programming language'),
  ('Programming', 4, '', 'Java', 'Programming language'),
  ('Programming', 4, '', 'C#', 'Programming language'),
  ('Programming', 4, '', 'Dart', 'Programming language'),
  ('Programming', 4, '', 'SQL', 'Query language'),
  ('Programming', 4, '', 'FastAPI', 'Python framework'),
  ('Programming', 4, '', 'Flask', 'Python framework'),
  ('Programming', 4, '', 'React.js', 'JavaScript library'),
  ('Programming', 4, '', 'Node.js', 'JavaScript runtime'),
  ('Programming', 4, '', 'Flutter', 'Mobile framework');

commit;

select (select count(*) from public.projects where summary is not null) as project_cards,
       (select count(*) from public.skills) as skills;

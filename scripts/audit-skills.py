"""Inventory the complete, unmodified upstream checkouts used by this project."""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPOS = ['designer-skills', 'ai-design-skills', 'ux-pgm-skills', 'design-leadership-skills', 'inclusive-design-skills']

def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args], text=True, encoding='utf-8').strip()

def main():
    repositories, skills = [], []
    for name in REPOS:
        repo = ROOT / 'vendor' / name
        candidates = sorted(repo.rglob('SKILL.md'))
        canonical = [p for p in candidates if name != 'ai-design-skills' or p.relative_to(repo).parts[0] == 'skills']
        repositories.append({
            'name': name, 'url': git(repo, 'remote', 'get-url', 'origin'),
            'commit': git(repo, 'rev-parse', 'HEAD'), 'tree': git(repo, 'rev-parse', 'HEAD^{tree}'),
            'shallow': git(repo, 'rev-parse', '--is-shallow-repository') == 'true',
            'worktree_clean': not git(repo, 'status', '--porcelain'),
            'license': 'MIT' if (repo / 'LICENSE').is_file() and 'MIT' in (repo / 'LICENSE').read_text(encoding='utf-8') else 'inspect LICENSE',
            'canonical_skill_count': len(canonical), 'physical_skill_files': len(candidates)
        })
        for path in canonical:
            text = path.read_text(encoding='utf-8')
            match = re.search(r'^name:\s*(.+)$', text, re.M)
            description = re.search(r'^description:\s*(.+)$', text, re.M)
            skills.append({'repository': name, 'name': match.group(1).strip() if match else path.parent.name,
                           'description': description.group(1).strip() if description else '',
                           'path': path.relative_to(ROOT).as_posix()})
    result = {'review_date': '2026-12-03', 'acquisition': 'full git clone',
              'canonical_skill_count': len(skills), 'repositories': repositories, 'skills': skills}
    (ROOT / 'research').mkdir(exist_ok=True)
    (ROOT / 'research' / 'skills-lock.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({k: v for k, v in result.items() if k != 'skills'}, ensure_ascii=False, indent=2))

if __name__ == '__main__':
    main()

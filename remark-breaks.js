// Minimal remark plugin: turn every single newline inside text into a hard
// line break (<br>), so poems can be written naturally without trailing
// double spaces. Blank lines still separate paragraphs/stanzas.
export default function remarkBreaks() {
  const walk = (node) => {
    if (!node.children) return;
    const out = [];
    for (const child of node.children) {
      if (child.type === 'text' && child.value.includes('\n')) {
        const parts = child.value.split(/[ \t]*\r?\n[ \t]*/);
        parts.forEach((value, i) => {
          if (i > 0) out.push({ type: 'break' });
          if (value) out.push({ type: 'text', value });
        });
      } else {
        walk(child);
        out.push(child);
      }
    }
    node.children = out;
  };
  return (tree) => walk(tree);
}

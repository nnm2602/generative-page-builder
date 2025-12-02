/**
 * Simplified JSX Parser for React Native
 * Converts JSX string to component tree
 */

export function parseJSX(jsxCode) {
  try {
    const cleanCode = jsxCode.trim();
    const tokens = tokenize(cleanCode);
    const tree = parse(tokens);
    return tree;
  } catch (err) {
    throw new Error(`JSX parsing failed: ${err.message}`);
  }
}

function tokenize(code) {
  const tokens = [];
  let i = 0;

  while (i < code.length) {
    // Skip whitespace
    if (/\s/.test(code[i])) {
      i++;
      continue;
    }

    // Opening/self-closing tag
    if (code[i] === '<' && code[i + 1] !== '/') {
      const tagEnd = code.indexOf('>', i);
      if (tagEnd === -1) throw new Error('Unclosed tag');

      const tagContent = code.substring(i + 1, tagEnd);
      const isSelfClosing = tagContent.endsWith('/');
      const cleanTag = isSelfClosing ? tagContent.slice(0, -1).trim() : tagContent.trim();

      const { name, props } = parseTag(cleanTag);

      tokens.push({
        type: isSelfClosing ? 'SELF_CLOSING_TAG' : 'OPEN_TAG',
        name,
        props
      });

      i = tagEnd + 1;
      continue;
    }

    // Closing tag
    if (code[i] === '<' && code[i + 1] === '/') {
      const tagEnd = code.indexOf('>', i);
      if (tagEnd === -1) throw new Error('Unclosed closing tag');

      const tagName = code.substring(i + 2, tagEnd).trim();

      tokens.push({
        type: 'CLOSE_TAG',
        name: tagName
      });

      i = tagEnd + 1;
      continue;
    }

    // Text content
    const nextTag = code.indexOf('<', i);
    if (nextTag === -1 || nextTag === i) {
      i++;
      continue;
    }

    const textContent = code.substring(i, nextTag).trim();
    if (textContent) {
      tokens.push({
        type: 'TEXT',
        content: textContent
      });
    }

    i = nextTag;
  }

  return tokens;
}

function parseTag(tagString) {
  const spaceIndex = tagString.indexOf(' ');

  if (spaceIndex === -1) {
    return { name: tagString, props: {} };
  }

  const name = tagString.substring(0, spaceIndex);
  const propsString = tagString.substring(spaceIndex + 1).trim();

  const props = parseProps(propsString);

  return { name, props };
}

function parseProps(propsString) {
  const props = {};
  let i = 0;

  while (i < propsString.length) {
    // Skip whitespace
    if (/\s/.test(propsString[i])) {
      i++;
      continue;
    }

    // Find prop name
    const equalIndex = propsString.indexOf('=', i);
    if (equalIndex === -1) break;

    const propName = propsString.substring(i, equalIndex).trim();

    // Find prop value
    i = equalIndex + 1;
    while (/\s/.test(propsString[i])) i++;

    let propValue;

    if (propsString[i] === '"') {
      // String value
      const closeQuote = propsString.indexOf('"', i + 1);
      propValue = propsString.substring(i + 1, closeQuote);
      i = closeQuote + 1;
    } else if (propsString[i] === '{') {
      // Object/expression value
      let braceCount = 1;
      let j = i + 1;
      while (j < propsString.length && braceCount > 0) {
        if (propsString[j] === '{') braceCount++;
        if (propsString[j] === '}') braceCount--;
        j++;
      }
      const exprContent = propsString.substring(i + 1, j - 1);
      try {
        propValue = JSON.parse(exprContent);
      } catch {
        propValue = exprContent;
      }
      i = j;
    } else {
      // Boolean or other
      const nextSpace = propsString.indexOf(' ', i);
      const valueEnd = nextSpace === -1 ? propsString.length : nextSpace;
      propValue = propsString.substring(i, valueEnd);
      i = valueEnd;
    }

    props[propName] = propValue;
  }

  return props;
}

function parse(tokens) {
  const stack = [];
  let current = null;

  for (const token of tokens) {
    if (token.type === 'OPEN_TAG') {
      const node = {
        type: token.name,
        props: token.props,
        children: []
      };

      if (current) {
        current.children.push(node);
        stack.push(current);
        current = node;
      } else {
        current = node;
      }
    } else if (token.type === 'SELF_CLOSING_TAG') {
      const node = {
        type: token.name,
        props: token.props,
        children: []
      };

      if (current) {
        current.children.push(node);
      } else {
        current = node;
      }
    } else if (token.type === 'TEXT') {
      if (current) {
        current.children.push(token.content);
      }
    } else if (token.type === 'CLOSE_TAG') {
      if (stack.length > 0) {
        current = stack.pop();
      }
    }
  }

  return current;
}

function ages(obj) {
  const res = {};
  
  for (const name in obj) {
    const p = obj[name];
    res[name] = p.died - p.born;
  }
  return res;
}

module.exports = { ages };

function greet(name) {
  return `Hello, ${name}! Welcome to git and it's commands training.`;
}

if (require.main === module) {
  console.log(greet('Developer'));
}

module.exports = { greet };
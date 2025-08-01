
class ReporterExample {
  onFinished(files) {
    const file = files[0];
    console.log('File `name`: ', file.name);
    console.log('File `filepath`: ', file.filepath);
  }
}

module.exports = ReporterExample;

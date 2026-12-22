//The function that you pass in can be used as an argument

function task1(callback) {
  setTimeout(function () {
    console.log(`Task 1 completed`);
    calllback();
  }, 2000);
}

function task2(callback) {
  setTimeout(function () {
    console.log(`Task 2 completed`);
    callback();
  }, 1000);
}

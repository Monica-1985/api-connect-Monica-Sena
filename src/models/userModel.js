let users = [];

let nextId = 1;

function getNextId() {
    return nextId++;
}

module.exports = {
    users,
    getNextId
};

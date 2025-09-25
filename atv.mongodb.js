const database = "test";

const collection = "messages";

use(database);

// db[collection].find({})
//     .sort({ _id: -1 });

// db[collection].find({})
//     .sort({ _id: 1 });

db[collection].find({
    mensagem:/Fallenzao/
});
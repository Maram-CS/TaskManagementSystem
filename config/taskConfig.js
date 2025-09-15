import {connect} from "mongoose";

const taskConfig = async (dataBase) => {
    try {
        await connect (`mongodb://localhost:27017/${dataBase}`);
        console.log(`dataBase is connecting as ${dataBase}`);
    }catch(err) {
        console.error(err);
    }
}

export default taskConfig;
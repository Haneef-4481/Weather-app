import {merge} from "webpack-merge";
import common from "./webpack.common.js";

export default merge(common, {
    mode: "dev",
    devtool: 'inline-source-map',
   devServer: {
     static: './dist',
   },
});
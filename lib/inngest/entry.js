import { serve } from "inngest/next"; 
import { inngest } from "./client";
import { helloWorld } from "./function";

export default serve(inngest, [helloWorld]);

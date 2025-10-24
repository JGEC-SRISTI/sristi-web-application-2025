import React from "react";
import DecryptedText from "./DecryptedText";

const Text = React.memo(({ text }: { text: string }) => (
    <DecryptedText speed={100} maxIterations={20} text={text} />
));
Text.displayName = "Text";
export default Text;
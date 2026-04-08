import JoditEditor from "jodit-react";
import { forwardRef } from "react";

const Editor = forwardRef(({ content, handleBlur }, ref) => {
  return (
    <JoditEditor
      ref={ref}
      value={content}
      config={{
        readonly: false,
        placeholder: "Start typing...",
        height: "100px",  
        toolbar: false,
      }}
      onBlur={(newContent) => handleBlur(newContent)}
    />
  );
});
export default Editor;

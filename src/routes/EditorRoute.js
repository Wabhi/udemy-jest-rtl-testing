import Split from "react-split";
import TreePanel from "../components/tree/TreePanel";
import EditorPage from "../components/editor/EditorPanel";


function EditorRoute() {
  return (
    <div>
      <Split
        sizes={[15, 85]}
        gutterSize={6}
        direction="horizontal"
        cursor="col-resize"
        className="flex flex-row"
      >
        <div>
          <TreePanel/>
        </div>
        <div>
          <EditorPage/>
        </div>
      </Split>
    </div>
  );
}
export default EditorRoute;

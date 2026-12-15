// const heading = React.createElement("h1",{id:"heading"},"JAAT BALWAN, JAI BHAGWAN!!!!");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

//this was so easy to make only one element , now if we want to make :
/**
 * <div id="paremt">
 *      <div id="child1">
 *          <h1>This is first child</h1>
 *          <h2>This is first child</h2>
 *      </div>
 *      <div id="child2">
 *          <h1>This is first child</h1>
 *          <h2>This is first child</h2>
 *      </div>
 * </div>
 */

// so when we want to create an sibling, we use [] array

const parent = React.createElement("div",{id:"parent"},
    [
        React.createElement("div",{id:"child1"},[
            React.createElement("h1",{},"This is heading 1!!!"),
            React.createElement("h2",{},"This is heading 2!!!")
        ]),
        React.createElement("div",{id:"child2"},[
            React.createElement("h1",{},"This is heading 1!!!"),
            React.createElement("h2",{},"This is heading 2!!!")
        ])
    ]
);

const root= ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);

      const heading = React.createElement(
        "h1",
        {id: "heading"},
        "Hello World by React!"
    )
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(heading);
 
 
// /* <div id="parent">
//   <div id="child">
//     <h1></h1>
//   </div>
// </div> */
 
const parent = React.createElement(
  "div",
  {id: "parent"},
 [ React.createElement("div",{id:"child"},[React.createElement("h1",  {id:"heading1"}, "I am h1 tag"), React.createElement("h2",   {id:"heading2"},  "I am an h2 tag")])
,
React.createElement("div",{id:"child2"},[React.createElement("h1",  {id:"heading1"}, "I am h1 tag"), React.createElement("h2",   {id:"heading2"},  "I am an h2 tag")])
 ]
)
 
root.render(parent);
console.log(parent);
 
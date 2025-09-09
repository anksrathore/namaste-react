const User = (props) => {
    // const {resObjs} = props;
    const {saffola, location} = props; 
    return (
        <div className="user-card">
            <h2>Name:{named}</h2>
            <h3>Location:{location}</h3>
            <h4>Contact: @akshaymarch7</h4>
        </div>
    );
};


export default User;
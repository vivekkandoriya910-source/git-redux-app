

let initialState = JSON.parse(localStorage.getItem("reduxdata")) || [];

const formReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADD": {
            localStorage.setItem("reduxdata", JSON.stringify([...state, action.payload]));
            return [...state, action.payload];
        }

        case "REMOVE": {
            localStorage.setItem("reduxdata", JSON.stringify(state?.filter((item, index) => index !== action.payload)));
            return state?.filter((item, index) => index !== action.payload);
        }

        case "EDIT": {

            const update = state?.map((item, index) => {
                if (index === action.payload.index) {
                    return action.payload.item
                }
                return item;

            })
            localStorage.setItem("reduxdata", JSON.stringify(update));
            return update;

        }
        case "SORT": {
            const sortedData = [...state].sort((a, b) => a.username.localeCompare(b.username));
            // localStorage.setItem("reduxdata", JSON.stringify(sortedData));
            return sortedData;
        }
        case "SEARCH": {
            const search = [...state].filter((item, index) => {
                return item.username.toLowerCase().includes(action.payload.toLowerCase());
            });
            return search;
        }


        default:
            return state;
    }
};

export { formReducer };
export function addData(data) {
    return {
        type: "ADD", payload: data
    }
};

export function RemoveData(index) {
    return {
        type: "REMOVE", payload: index
    }
};

export function EditData(item, index) {
    return {
        type: "EDIT", payload: { item, index }
    }
};

export function SortData(data) {
    return {
        type: "SORT", payload: data
    }
};

export function SearchData(item) {
    return {
        type: "SEARCH", payload: item
    }
};

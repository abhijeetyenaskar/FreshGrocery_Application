export const capitalize = (s) => {
    return s.replace(/%20|-/g, " ").split(" ").map(item => item.charAt(0).toUpperCase() + item.slice(1)).join(" ");
};
const userExample = [{"id":"taro", "password":"abc"},{"id":"hanako", "password":"efg"}];
const userNothing = [];

export const findAll = {users: userExample};

export const findById = ((id) => {
    const result = userExample.find((user) => user.id === id);
    if(!result){
        return {users: userNothing};
    }
    return {users: [result]};
});
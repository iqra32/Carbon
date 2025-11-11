import { createSlice } from '@reduxjs/toolkit';

const userRoleSlice = createSlice({
    name: 'role',
    initialState: {
        userRole: 'admin',
    },
    reducers: {
        dispatchUserRole: (state, action) => {
            state.userRole = action.payload;
        },
    },
});

export const { dispatchUserRole } = userRoleSlice.actions;

export default userRoleSlice.reducer;

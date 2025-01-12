import Vue from 'vue';

const state = {
    data: {

    },
    title: ''
};

const getters = {
    data(state) {
        return state.data;
    },
    title(state) {
        return state.title;
    },
    userCenter(state) {
        return state.data;
    }
};

const mutations = {
    data(state, data) {
        state.data = data;
    },
    title(state, data) {
        state.title = data;
    },
};

const actions = {
    data(context) {
        Vue.prototype.$request({
            url: Vue.prototype.$api.user.config,
        }).then(res => {
            let { data, code } = res;
            if (code === 0) {
                let config = data.config;
                if (data && config && config.user_center) {
                    context.commit('data', config.user_center);
                }
                if (data && config && config.user_center_title) {
                    context.commit('title', config.user_center_title);
                }
            }
        });
    },
};

export default {
    namespaced: true,
    state,
    getters,
    mutations,
    actions
}

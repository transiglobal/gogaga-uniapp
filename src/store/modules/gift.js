import request from '../../core/request.js';

const state = {
    theme: '',
    theme_color: null,
    address_id: '',
    store_id: '',
    form_data: {},
    big_gift_pic: '',
	theme_id: ''
};

const getters = {
    theme_color(state) {
        return state.theme_color;
    },
};

const mutations = {
    addressId(state, data) {
        state.address_id = data;
    },
    theme_color(state, data) {
        state.theme_color = data;
    },
    storeId(state, data) {
        state.store_id = data;
    },
    setGiftPic(state, data) {
        state.big_gift_pic = data;
    },
    setTheme(state, data) {
        switch (data) {
            case 1:
                state.theme = 'streamer-gold-gift';
				state.theme_id = 'd';
                break;
            case 2:
                state.theme = 'romantic-powder-gift';
				state.theme_id = 'c';
                break;
            case 3:
                state.theme = 'taste-red-gift';
				state.theme_id = 'f';
                break;
            case 4:
                state.theme = 'elegant-purple-gift';
				state.theme_id = 'e';
                break;
            case 5:
                state.theme = 'fresh-green-gift';
				state.theme_id = 'g';
                break;
            case 6:
                state.theme = 'business-blue-gift';
				state.theme_id = 'h';
                break;
            default:
                state.theme = 'streamer-gold-gift';
				state.theme_id = 'd';
        }
    },
    setFormData(state, data) {
        state.form_data = data;
    }
};

const actions = {
    // 获取后台 Gift插件 参数配置
    getConfig(content, data) {
        // uni.showLoading({
        //     title: '加载中',
        // });
        request({
           url: data,
           method: 'get',
        }).then(res => {
           uni.hideLoading();
            if (res.code === 0) {
                context.commit('setTheme', Number(res.data.theme.id));
                context.commit('theme_color', res.data.theme_color);
                // uni.setNavigationBarTitle({
                //     title: res.data.title,
                // });
            }
        }).catch(() => {
           uni.hideLoading();
        });
    }
};

export default {
    namespaced:true,
    state,
    getters,
    mutations,
    actions
}

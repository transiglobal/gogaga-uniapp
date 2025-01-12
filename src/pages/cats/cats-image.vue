<template>
    <image class="cats" v-show="is_loading" @load="imgLoad" :src="goodsImg.add"
        :style="{ 'background-color': theme.background }"></image>
</template>

<script>
import { mapGetters, mapState } from 'vuex';
export default {
    name: "cats-image",

    computed: {
        ...mapState({
            goodsImg: state => state.mallConfig.__wxapp_img.goods,
        })
    },
    props: {
        theme: Object
    },

    data() {
        return {
            is_loading: false
        }
    },

    methods: {
        imgLoad() {
            console.log('goodsImg', this.goodsImg);
            this.is_loading = true;
        }
    }
}
</script>

<style scoped lang="scss">
.cats {
    width:#{56rpx};
    height:#{56rpx};
}
</style>

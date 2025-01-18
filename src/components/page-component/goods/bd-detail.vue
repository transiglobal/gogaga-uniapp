<template>
    <view class="bd-detail" :style="{ 'background-color': getTheme.secondary_text }">
        <view class="detail" v-if="newDetail">
            <!-- <image src="/static/image/icon/goods-detail.png"></image> -->
            <app-rich-text :background="getTheme.secondary_text" :image-prop="imageProp"
                :content="newDetail"></app-rich-text>
        </view>
    </view>
</template>

<script>
import appRichText from "../../basic-component/app-rich/parse";
import { mapGetters } from "vuex";

export default {
    name: "bd-detail",

    components: {
        'app-rich-text': appRichText,
    },

    props: {
        detail: {
            type: String,
            default() {
                return '';
            }
        },
    },
    created() {
        this.$store.dispatch('gConfig/setImageWidth', 48);
    },
    data() {
        return {
            imageProp: {
                mode: 'aspectFit',
                padding: 0,
                lazyLoad: false,
                domain: '',
                paddinglimit: '',
            },

        }
    },
    computed: {
        newDetail() {
            let detail = '';
            if (this.detail) {
                detail = this.detail;
            }
            return detail;
        },
        ...mapGetters('mallConfig', {
            getTheme: 'getTheme',
        }),
    }
}
</script>

<style scoped lang="scss">
.bd-detail {
    width: 702upx;
    padding: 20upx 0;
    //background-color: #ffffff;
    border-radius: 15upx;
    margin: 24upx 24upx 0 24upx;

    image {
        width: 100%;
        height: 80rpx;
        display: block;
    }
}
</style>
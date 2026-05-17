<template>
    <section>
        <h1>Info</h1>

        <div v-if="loading" class="message">
            Loading information...
        </div>

        <div v-else-if="error" class="message error">
            {{ error }}
        </div>

        <div v-else class="info-card" v-html="content"></div>
    </section>
</template>

<script>
import api from '../services/api';

export default {
    data() {
        return {
            content: '',
            loading: true,
            error: ''
        };
    },

    async mounted() {
        try {
            const response = await api.get('/info');
            this.content = response.data.html;
        } catch (error) {
            this.error = 'Could not load info page. Please check if the backend is running.';
        } finally {
            this.loading = false;
        }
    }
};
</script>
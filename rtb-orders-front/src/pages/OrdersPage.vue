<template>
    <section>
        <h1>Orders</h1>

        <div v-if="loading" class="message">
            Loading orders...
        </div>

        <div v-else-if="error" class="message error">
            {{ error }}
        </div>

        <template v-else>
            <div class="summary-grid">
                <div v-for="item in summary" :key="item.sellerId" class="summary-card">
                    <small>Total of {{ item.sellerName }}</small>
                    <strong>{{ item.formattedTotal }}</strong>
                </div>
            </div>

            <RetargetingBanner @open="showRetargetingModal = true" />

            <div class="filters">
                <input v-model="search" placeholder="Search..." />

                <select v-model="seller">
                    <option value="">All sellers</option>
                    <option v-for="item in summary" :key="item.sellerId" :value="item.sellerName">
                        {{ item.sellerName }}
                    </option>
                </select>

                <select v-model="country">
                    <option value="">All countries</option>
                    <option value="BRA">BRA</option>
                    <option value="ARG">ARG</option>
                    <option value="MEX">MEX</option>
                </select>
            </div>

            <table>
                <thead>
                    <tr>
                        <th @click="changeSort('orderId')">Order Id {{ sortIcon('orderId') }}</th>
                        <th @click="changeSort('orderDate')">Date {{ sortIcon('orderDate') }}</th>
                        <th @click="changeSort('product')">Product {{ sortIcon('product') }}</th>
                        <th @click="changeSort('price')">Price {{ sortIcon('price') }}</th>
                        <th @click="changeSort('sellerName')">Seller {{ sortIcon('sellerName') }}</th>
                        <th @click="changeSort('country')">Country {{ sortIcon('country') }}</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="order in filteredOrders" :key="order.orderId">
                        <td>{{ order.orderId }}</td>
                        <td>{{ order.orderDate }}</td>
                        <td>{{ order.product }}</td>
                        <td>{{ order.formattedPrice }}</td>
                        <td>{{ order.sellerName }}</td>
                        <td>{{ order.countryFlag }} {{ order.country }}</td>
                    </tr>
                </tbody>
            </table>
        </template>

        <div v-if="showRetargetingModal" class="modal-backdrop">
            <div class="modal-card">
                <div class="modal-header">
                    <h2>Retargeting campaign idea</h2>
                    <button type="button" @click="showRetargetingModal = false">×</button>
                </div>

                <p>
                    This simple view groups orders by product and helps identify products that could be used
                    in personalized retargeting campaigns.
                </p>

                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Orders</th>
                            <th>Total value</th>
                            <th>Suggested audience</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="item in retargetingIdeas" :key="item.product">
                            <td>{{ item.product }}</td>
                            <td>{{ item.orders }}</td>
                            <td>{{ item.formattedTotal }}</td>
                            <td>{{ item.audience }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

    </section>
</template>

<script>
import api from '../services/api';
import RetargetingBanner from '../components/RetargetingBanner.vue';

export default {
    components: {
        RetargetingBanner
    },

    data() {
        return {
            orders: [],
            summary: [],
            search: '',
            country: '',
            seller: '',
            sortField: 'orderId',
            defaultSortField: 'orderId',
            showRetargetingModal: false,
            sortDirection: 'asc',
            loading: true,
            error: ''
        };
    },

    computed: {
        filteredOrders() {
            const search = this.search.toLowerCase();

            return this.orders
                .filter((order) => {
                    const matchesSearch =
                        String(order.orderId).includes(search) ||
                        order.product.toLowerCase().includes(search) ||
                        order.sellerName.toLowerCase().includes(search);

                    const matchesCountry = this.country ? order.country === this.country : true;
                    const matchesSeller = this.seller ? order.sellerName === this.seller : true;

                    return matchesSearch && matchesCountry && matchesSeller;
                })
                .sort((a, b) => {
                    if (!this.sortField) {
                        return 0;
                    }

                    const first = a[this.sortField];
                    const second = b[this.sortField];

                    if (first > second) {
                        return this.sortDirection === 'asc' ? 1 : -1;
                    }

                    if (first < second) {
                        return this.sortDirection === 'asc' ? -1 : 1;
                    }

                    return 0;
                });
        },
        retargetingIdeas() {
            const products = {};

            this.orders.forEach((order) => {
                if (!products[order.product]) {
                    products[order.product] = {
                        product: order.product,
                        orders: 0,
                        total: 0
                    };
                }

                products[order.product].orders += 1;
                products[order.product].total += order.price;
            });

            return Object.values(products)
                .map((item) => ({
                    ...item,
                    formattedTotal: new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: 'PLN'
                    }).format(item.total),
                    audience: `Users interested in ${item.product}`
                }))
                .sort((a, b) => b.total - a.total)
                .slice(0, 5);
        }
    },

    async mounted() {
        try {
            const ordersResponse = await api.get('/orders');
            const summaryResponse = await api.get('/orders/summary');

            this.orders = ordersResponse.data.data;
            this.summary = summaryResponse.data.data;
        } catch (error) {
            this.error = 'Could not load orders. Please check if the backend is running.';
        } finally {
            this.loading = false;
        }
    },

    methods: {
        changeSort(field) {
            if (this.sortField !== field) {
                this.sortField = field;
                this.sortDirection = 'asc';
                return;
            }

            if (this.sortDirection === 'asc') {
                this.sortDirection = 'desc';
                return;
            }

            this.sortField = '';
            this.sortDirection = '';
        },

        sortIcon(field) {
            if (this.sortField !== field) {
                return '↕';
            }

            return this.sortDirection === 'asc' ? '↑' : '↓';
        }
    }
};
</script>
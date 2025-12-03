$(function () {
    //Json data by api call for order table
    $.get(orderListApiUrl, function (response) {
        if(response) {
            var table = '';
            var totalCost = 0;
            $.each(response, function(index, order) {
                totalCost += parseFloat(order.total);
                table += '<tr>' +
                    '<td>'+ order.datetime +'</td>'+
                    '<td>'+ order.order_id +'</td>'+
                    '<td>'+ order.customer_name +'</td>'+
                    '<td>'+ order.total.toFixed(2) +' Rs</td></tr>';
            });
            table += '<tr><td colspan="3" style="text-align: end"><b>Total</b></td><td><b>'+ totalCost.toFixed(2) +' Rs</b></td></tr>';
            $("table").find('tbody').empty().html(table);
        }
    });
});

$(document).ready(function() {
    loadAllOrders();
});

function loadAllOrders() {
    $.ajax({
        url: 'http://127.0.0.1:5000/getAllOrders',
        type: 'GET',
        dataType: 'json',
        success: function(orders) {
            console.log('Orders received:', orders);
            populateOrdersTable(orders);
        },
        error: function(error) {
            console.error('Error loading orders:', error);
            alert('Failed to load orders');
        }
    });
}

function populateOrdersTable(orders) {
    const tbody = $('table tbody');
    tbody.empty(); // Clear existing rows
    
    if (orders.length === 0) {
        tbody.html('<tr><td colspan="4" class="text-center">No orders found</td></tr>');
        return;
    }
    
    orders.forEach(function(order) {
        const row = `
            <tr>
                <td>${formatDate(order.datetime)}</td>
                <td>${order.order_id}</td>
                <td>${order.customer_name}</td>
                <td>${order.total}</td>
            </tr>
        `;
        tbody.append(row);
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}
// Donut Chart for Gender Distribution
function createDonutChart(data, containerId = '#gender-chart') {
    const container = d3.select(containerId);
    container.selectAll('*').remove();
    
    const width = container.node().getBoundingClientRect().width;
    const height = 400;
    const radius = Math.min(width, height) / 2 - 40;
    
    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width / 2},${height / 2})`);
    
    // Group data by gender
    const genderData = d3.rollup(
        data,
        v => ({
            count: v.length,
            avgCharge: d3.mean(v, d => d.charges)
        }),
        d => d.sex
    );
    
    const pieData = Array.from(genderData, ([key, value]) => ({
        gender: key,
        count: value.count,
        avgCharge: value.avgCharge
    }));
    
    // Color scale
    const colorScale = d3.scaleOrdinal()
        .domain(['male', 'female'])
        .range(['#3b82f6', '#ec4899']);
    
    // Pie layout
    const pie = d3.pie()
        .value(d => d.count)
        .sort(null);
    
    // Arc generator
    const arc = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius);
    
    const arcHover = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius * 1.1);
    
    // Tooltip
    const tooltip = d3.select('#tooltip');
    
    // Draw arcs
    const arcs = svg.selectAll('.arc')
        .data(pie(pieData))
        .enter()
        .append('g')
        .attr('class', 'arc');
    
    arcs.append('path')
        .attr('fill', d => colorScale(d.data.gender))
        .attr('stroke', '#fff')
        .attr('stroke-width', 3)
        .on('mouseover', function(event, d) {
            d3.select(this)
                .transition()
                .duration(200)
                .attr('d', arcHover);
            
            tooltip.classed('show', true)
                .html(`
                    <strong>Gender:</strong> ${d.data.gender.charAt(0).toUpperCase() + d.data.gender.slice(1)}<br>
                    <strong>Count:</strong> ${d.data.count} (${((d.data.count / data.length) * 100).toFixed(1)}%)<br>
                    <strong>Avg Charges:</strong> $${d.data.avgCharge.toFixed(2)}
                `)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 10) + 'px');
        })
        .on('mouseout', function() {
            d3.select(this)
                .transition()
                .duration(200)
                .attr('d', arc);
            
            tooltip.classed('show', false);
        })
        .transition()
        .delay((d, i) => i * 300)
        .duration(1000)
        .attrTween('d', function(d) {
            const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
            return function(t) {
                return arc(interpolate(t));
            };
        });
    
    // Add labels
    arcs.append('text')
        .attr('class', 'arc-label')
        .attr('transform', d => `translate(${arc.centroid(d)})`)
        .attr('text-anchor', 'middle')
        .attr('opacity', 0)
        .text(d => `${d.data.gender.charAt(0).toUpperCase() + d.data.gender.slice(1)}`)
        .transition()
        .delay((d, i) => i * 300 + 1000)
        .duration(500)
        .attr('opacity', 1);
    
    arcs.append('text')
        .attr('class', 'arc-label')
        .attr('transform', d => {
            const pos = arc.centroid(d);
            return `translate(${pos[0]},${pos[1] + 18})`;
        })
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('opacity', 0)
        .text(d => `${((d.data.count / data.length) * 100).toFixed(1)}%`)
        .transition()
        .delay((d, i) => i * 300 + 1000)
        .duration(500)
        .attr('opacity', 0.8);
    
    // Center text
    svg.append('text')
        .attr('class', 'donut-center-text')
        .attr('y', -10)
        .text(data.length)
        .attr('opacity', 0)
        .transition()
        .delay(1500)
        .duration(500)
        .attr('opacity', 1);
    
    svg.append('text')
        .attr('class', 'donut-center-label')
        .attr('y', 10)
        .text('Total Patients')
        .attr('opacity', 0)
        .transition()
        .delay(1500)
        .duration(500)
        .attr('opacity', 1);
}

window.createDonutChart = createDonutChart;

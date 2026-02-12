// Scatter Plot for Age vs Charges and BMI vs Charges
function createScatterPlot(data, containerId, xField, yField = 'charges', colorField = 'smoker') {
    const container = d3.select(containerId);
    container.selectAll('*').remove();
    
    const margin = { top: 20, right: 120, bottom: 60, left: 80 };
    const width = container.node().getBoundingClientRect().width - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;
    
    const svg = container.append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Scales
    const x = d3.scaleLinear()
        .domain([d3.min(data, d => d[xField]) * 0.95, d3.max(data, d => d[xField]) * 1.05])
        .range([0, width]);
    
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d[yField]) * 1.1])
        .range([height, 0]);
    
    // Color scale
    const colorScale = d3.scaleOrdinal()
        .domain(['yes', 'no'])
        .range(['#ef4444', '#10b981']);
    
    // Add grid
    svg.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .call(d3.axisLeft(y).tickSize(-width).tickFormat(''));
    
    svg.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x).tickSize(-height).tickFormat(''));
    
    // Add X axis
    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x));
    
    // Add Y axis
    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y).tickFormat(d => `$${(d/1000).toFixed(0)}k`));
    
    // Add X axis label
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('x', width / 2)
        .attr('y', height + 45)
        .attr('text-anchor', 'middle')
        .text(xField === 'age' ? 'Age (years)' : 'BMI');
    
    // Add Y axis label
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', -60)
        .attr('text-anchor', 'middle')
        .text('Medical Charges');
    
    // Tooltip
    const tooltip = d3.select('#tooltip');
    
    // Add points
    const points = svg.selectAll('.scatter-point')
        .data(data)
        .enter()
        .append('circle')
        .attr('class', d => `scatter-point ${d[colorField] === 'yes' ? 'smoker' : 'non-smoker'}`)
        .attr('cx', d => x(d[xField]))
        .attr('cy', d => y(d[yField]))
        .attr('r', 0)
        .attr('opacity', 0)
        .attr('fill', d => colorScale(d[colorField]))
        .on('mouseover', function(event, d) {
            tooltip.classed('show', true)
                .html(`
                    <strong>${xField === 'age' ? 'Age' : 'BMI'}:</strong> ${d[xField]}<br>
                    <strong>Charges:</strong> $${d.charges.toFixed(2)}<br>
                    <strong>Smoker:</strong> ${d.smoker === 'yes' ? 'Yes' : 'No'}<br>
                    <strong>Gender:</strong> ${d.sex}<br>
                    <strong>Region:</strong> ${d.region}
                `)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 10) + 'px');
        })
        .on('mouseout', function() {
            tooltip.classed('show', false);
        });
    
    // Animate points
    anime({
        targets: points.nodes(),
        r: 5,
        opacity: 0.7,
        delay: anime.stagger(3, {from: 'center'}),
        duration: 800,
        easing: 'easeOutBack'
    });
    
    // Add legend
    const legend = svg.append('g')
        .attr('class', 'legend')
        .attr('transform', `translate(${width + 20}, 20)`);
    
    const legendData = [
        { label: 'Smoker', color: '#ef4444' },
        { label: 'Non-Smoker', color: '#10b981' }
    ];
    
    const legendItems = legend.selectAll('.legend-item')
        .data(legendData)
        .enter()
        .append('g')
        .attr('class', 'legend-item')
        .attr('transform', (d, i) => `translate(0, ${i * 25})`);
    
    legendItems.append('circle')
        .attr('cx', 8)
        .attr('cy', 8)
        .attr('r', 6)
        .attr('fill', d => d.color);
    
    legendItems.append('text')
        .attr('x', 20)
        .attr('y', 12)
        .text(d => d.label);
}

window.createScatterPlot = createScatterPlot;

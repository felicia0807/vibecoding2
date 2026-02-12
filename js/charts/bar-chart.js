// Bar Chart for Regional Analysis
function createBarChart(data, containerId = '#regional-chart') {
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
    
    // Group data by region and smoker status
    const regions = ['northeast', 'northwest', 'southeast', 'southwest'];
    const smokerStatus = ['yes', 'no'];
    
    const groupedData = regions.map(region => {
        const smoker = d3.mean(data.filter(d => d.region === region && d.smoker === 'yes'), d => d.charges) || 0;
        const nonSmoker = d3.mean(data.filter(d => d.region === region && d.smoker === 'no'), d => d.charges) || 0;
        return { region, smoker, nonSmoker };
    });
    
    // Scales
    const x0 = d3.scaleBand()
        .domain(regions)
        .range([0, width])
        .padding(0.2);
    
    const x1 = d3.scaleBand()
        .domain(smokerStatus)
        .range([0, x0.bandwidth()])
        .padding(0.1);
    
    const y = d3.scaleLinear()
        .domain([0, d3.max(groupedData, d => Math.max(d.smoker, d.nonSmoker)) * 1.1])
        .range([height, 0]);
    
    // Color scale
    const colorScale = d3.scaleOrdinal()
        .domain(['yes', 'no'])
        .range(['#ef4444', '#10b981']);
    
    // Add X axis
    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x0).tickFormat(d => d.charAt(0).toUpperCase() + d.slice(1)));
    
    // Add Y axis
    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y).tickFormat(d => `$${(d/1000).toFixed(0)}k`));
    
    // Add Y axis label
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', -60)
        .attr('text-anchor', 'middle')
        .text('Average Charges');
    
    // Tooltip
    const tooltip = d3.select('#tooltip');
    
    // Add bars
    const barGroups = svg.selectAll('.bar-group')
        .data(groupedData)
        .enter()
        .append('g')
        .attr('class', 'bar-group')
        .attr('transform', d => `translate(${x0(d.region)},0)`);
    
    // Smoker bars
    barGroups.append('rect')
        .attr('class', 'bar')
        .attr('x', x1('yes'))
        .attr('width', x1.bandwidth())
        .attr('y', height)
        .attr('height', 0)
        .attr('fill', colorScale('yes'))
        .on('mouseover', function(event, d) {
            tooltip.classed('show', true)
                .html(`
                    <strong>Region:</strong> ${d.region.charAt(0).toUpperCase() + d.region.slice(1)}<br>
                    <strong>Type:</strong> Smoker<br>
                    <strong>Avg Charges:</strong> $${d.smoker.toFixed(2)}
                `)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 10) + 'px');
        })
        .on('mouseout', function() {
            tooltip.classed('show', false);
        })
        .transition()
        .delay((d, i) => i * 100)
        .duration(800)
        .attr('y', d => y(d.smoker))
        .attr('height', d => height - y(d.smoker));
    
    // Non-smoker bars
    barGroups.append('rect')
        .attr('class', 'bar')
        .attr('x', x1('no'))
        .attr('width', x1.bandwidth())
        .attr('y', height)
        .attr('height', 0)
        .attr('fill', colorScale('no'))
        .on('mouseover', function(event, d) {
            tooltip.classed('show', true)
                .html(`
                    <strong>Region:</strong> ${d.region.charAt(0).toUpperCase() + d.region.slice(1)}<br>
                    <strong>Type:</strong> Non-Smoker<br>
                    <strong>Avg Charges:</strong> $${d.nonSmoker.toFixed(2)}
                `)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 10) + 'px');
        })
        .on('mouseout', function() {
            tooltip.classed('show', false);
        })
        .transition()
        .delay((d, i) => i * 100 + 50)
        .duration(800)
        .attr('y', d => y(d.nonSmoker))
        .attr('height', d => height - y(d.nonSmoker));
    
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
    
    legendItems.append('rect')
        .attr('width', 18)
        .attr('height', 18)
        .attr('fill', d => d.color);
    
    legendItems.append('text')
        .attr('x', 24)
        .attr('y', 13)
        .text(d => d.label);
}

window.createBarChart = createBarChart;

// Box Plot for Smoker vs Non-Smoker Comparison
function createBoxPlot(data, containerId = '#boxplot-chart') {
    const container = d3.select(containerId);
    container.selectAll('*').remove();
    
    const margin = { top: 20, right: 30, bottom: 60, left: 80 };
    const width = container.node().getBoundingClientRect().width - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;
    
    const svg = container.append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Group data by smoker status
    const groups = ['yes', 'no'];
    const boxData = groups.map(group => {
        const values = data.filter(d => d.smoker === group).map(d => d.charges).sort(d3.ascending);
        const q1 = d3.quantile(values, 0.25);
        const median = d3.quantile(values, 0.5);
        const q3 = d3.quantile(values, 0.75);
        const iqr = q3 - q1;
        const min = Math.max(d3.min(values), q1 - 1.5 * iqr);
        const max = Math.min(d3.max(values), q3 + 1.5 * iqr);
        const outliers = values.filter(v => v < min || v > max);
        
        return { group, values, q1, median, q3, min, max, outliers };
    });
    
    // Scales
    const x = d3.scaleBand()
        .domain(groups)
        .range([0, width])
        .padding(0.4);
    
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.charges) * 1.1])
        .range([height, 0]);
    
    // Add X axis
    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x).tickFormat(d => d === 'yes' ? 'Smoker' : 'Non-Smoker'));
    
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
        .text('Medical Charges');
    
    // Tooltip
    const tooltip = d3.select('#tooltip');
    
    // Draw box plots
    boxData.forEach((d, i) => {
        const xPos = x(d.group) + x.bandwidth() / 2;
        const boxWidth = x.bandwidth() * 0.6;
        
        // Vertical line (whiskers)
        svg.append('line')
            .attr('class', 'whisker')
            .attr('x1', xPos)
            .attr('x2', xPos)
            .attr('y1', y(d.min))
            .attr('y2', y(d.max))
            .attr('opacity', 0)
            .transition()
            .delay(i * 200 + 300)
            .duration(500)
            .attr('opacity', 1);
        
        // Min line
        svg.append('line')
            .attr('class', 'whisker')
            .attr('x1', xPos - boxWidth / 4)
            .attr('x2', xPos + boxWidth / 4)
            .attr('y1', y(d.min))
            .attr('y2', y(d.min))
            .attr('opacity', 0)
            .transition()
            .delay(i * 200 + 300)
            .duration(500)
            .attr('opacity', 1);
        
        // Max line
        svg.append('line')
            .attr('class', 'whisker')
            .attr('x1', xPos - boxWidth / 4)
            .attr('x2', xPos + boxWidth / 4)
            .attr('y1', y(d.max))
            .attr('y2', y(d.max))
            .attr('opacity', 0)
            .transition()
            .delay(i * 200 + 300)
            .duration(500)
            .attr('opacity', 1);
        
        // Box
        svg.append('rect')
            .attr('class', `box ${d.group === 'yes' ? 'smoker' : 'non-smoker'}`)
            .attr('x', xPos - boxWidth / 2)
            .attr('width', boxWidth)
            .attr('y', y(d.q1))
            .attr('height', 0)
            .on('mouseover', function(event) {
                tooltip.classed('show', true)
                    .html(`
                        <strong>${d.group === 'yes' ? 'Smoker' : 'Non-Smoker'}</strong><br>
                        <strong>Median:</strong> $${d.median.toFixed(2)}<br>
                        <strong>Q1:</strong> $${d.q1.toFixed(2)}<br>
                        <strong>Q3:</strong> $${d.q3.toFixed(2)}<br>
                        <strong>Min:</strong> $${d.min.toFixed(2)}<br>
                        <strong>Max:</strong> $${d.max.toFixed(2)}
                    `)
                    .style('left', (event.pageX + 10) + 'px')
                    .style('top', (event.pageY - 10) + 'px');
            })
            .on('mouseout', function() {
                tooltip.classed('show', false);
            })
            .transition()
            .delay(i * 200)
            .duration(800)
            .attr('y', y(d.q3))
            .attr('height', y(d.q1) - y(d.q3));
        
        // Median line
        svg.append('line')
            .attr('class', 'median-line')
            .attr('x1', xPos - boxWidth / 2)
            .attr('x2', xPos + boxWidth / 2)
            .attr('y1', y(d.median))
            .attr('y2', y(d.median))
            .attr('opacity', 0)
            .transition()
            .delay(i * 200 + 500)
            .duration(500)
            .attr('opacity', 1);
        
        // Outliers
        svg.selectAll(`.outlier-${i}`)
            .data(d.outliers)
            .enter()
            .append('circle')
            .attr('class', 'outlier')
            .attr('cx', xPos)
            .attr('cy', d => y(d))
            .attr('r', 0)
            .transition()
            .delay((d, j) => i * 200 + 700 + j * 20)
            .duration(300)
            .attr('r', 3);
    });
}

window.createBoxPlot = createBoxPlot;

const {
  parseQueryParams,
  formatPaginatedResponse,
  generateRequestId,
  calculateAge
} = require('../utils/helpers');

describe('Helper Functions', () => {
  describe('parseQueryParams', () => {
    it('should parse pagination parameters', () => {
      const req = {
        query: {
          page: '2',
          limit: '20'
        }
      };

      const result = parseQueryParams(req);

      expect(result.page).toBe(2);
      expect(result.limit).toBe(20);
      expect(result.skip).toBe(20);
    });

    it('should use default values when not provided', () => {
      const req = { query: {} };
      const result = parseQueryParams(req);

      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
      expect(result.skip).toBe(0);
    });

    it('should parse sorting parameters', () => {
      const req = {
        query: {
          sortBy: 'firstName',
          sortOrder: 'asc'
        }
      };

      const result = parseQueryParams(req);

      expect(result.sort).toHaveProperty('firstName');
      expect(result.sort.firstName).toBe(1);
    });
  });

  describe('formatPaginatedResponse', () => {
    it('should format response correctly', () => {
      const data = [{ id: 1 }, { id: 2 }];
      const result = formatPaginatedResponse(data, 50, 2, 10);

      expect(result.data).toEqual(data);
      expect(result.pagination.total).toBe(50);
      expect(result.pagination.page).toBe(2);
      expect(result.pagination.limit).toBe(10);
      expect(result.pagination.totalPages).toBe(5);
      expect(result.pagination.hasNextPage).toBe(true);
      expect(result.pagination.hasPrevPage).toBe(true);
    });
  });

  describe('generateRequestId', () => {
    it('should generate unique request IDs', () => {
      const id1 = generateRequestId();
      const id2 = generateRequestId();

      expect(id1).toBeDefined();
      expect(id2).toBeDefined();
      expect(id1).not.toBe(id2);
    });
  });

  describe('calculateAge', () => {
    it('should calculate age correctly', () => {
      const birthDate = new Date('1990-01-01');
      const age = calculateAge(birthDate);

      expect(age).toBeGreaterThan(30);
      expect(typeof age).toBe('number');
    });
  });
});
